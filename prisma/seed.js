const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

// Função responsável por popular as tabelas com os dados iniciais
async function main() {
    try {
        // Nota: Aqui decidi envolver tudo dentro de uma transação para manter o principio da idempotencia,
        // porém como o método "upsert" já cuida desse cenário, não precisava. De qualquer forma decidi colocar
        // pra manter o padrão da arquitetura
        await prisma.$transaction(async (tx) => {

            // Perfil de vendedor padrão do sistema
            const vendedor = await tx.user.upsert({
                where: {
                    email: "vendedor@projectpay.com"
                },

                update: {},

                create: {
                    email: "vendedor@projectpay.com",
                    name: "Loja Full Tech",
                    role: "SELLER"
                }
            });

            // Perfil de plataforma padrão do sistema
            const plataforma = await tx.user.upsert({
                where: {
                    email: "plataforma@projectpay.com"
                },

                update: {},

                create: {
                    email: "plataforma@projectpay.com",
                    name: "projectPay ADM",
                    role: "PLATFORM"
                }
            });

            // Perfil de comprador padrão do sistema
            const comprador = await tx.user.upsert({
                where: {
                    email: "comprador@projectpay.com",
                },

                update: {},

                create: {
                    email: "comprador@projectpay.com",
                    name: "José Pereira Augusto",
                    role: "BUYER"
                }
            });

            // Inserindo os produtos padrões do sistema
            await tx.product.createMany({
                data: [
                    {
                        id: "11111111-1111-4111-8111-111111111111",
                        sellerId: vendedor.id,
                        name: "Teclado Mecânico",
                        priceCents: 35000,
                        stock: 5
                    },
                    {
                        id: "22222222-2222-4222-8222-222222222222",
                        sellerId: vendedor.id,
                        name: "Mouse Gamer",
                        priceCents: 25000,
                        stock: 12
                    }
                ],

                skipDuplicates: true
            });

            // Inserindo as carteiras padrões do sistema
            await tx.wallet.createMany({
                data: [
                    {
                        userId: vendedor.id,
                        type: "SELLER"
                    },
                    {
                        userId: plataforma.id,
                        type: "PLATFORM"
                    }
                ],

                skipDuplicates: true
            });
        });

        return;

    } catch (error) {
        console.error(`[ERRO - seed.js]: Não foi possível inserir os dados padrões do arquivo Seed.
                        Erro: ${error.message}`);
        
        throw error;
    };
};

// Chamamos a função e fazemos todas as verificações necessárias
main().
then(() => console.log("Seed executado com sucesso!"))
.catch((error) => {
    console.error(`Não foi possível executar o Seed da API.
                   Erro: ${error.message}`);

    process.exit(1);
})
.finally(async () => {
    await prisma.$disconnect(); // Por fim desconectamos do Prisma para o script acabar
});