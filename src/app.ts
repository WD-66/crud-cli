import { Command } from 'commander';

const program = new Command();
program
  .name('ecommerce-cli')
  .description('Simple product CRUD CLI')
  .version('1.0.0');

// LIST ALL
program
  .command('list')
  .description('List all products')
  .action(() => {});

// GET BY ID
program
  .command('get')
  .description('Get product by ID')
  .argument('<id>', 'Product ID')
  .action(() => {});

// SEARCH BY TAG
program
  .command('search')
  .description('Search products by tag')
  .argument('<tag>', 'Tag to search by')
  .action(() => {});

// ADD
program
  .command('add')
  .description('Add a new product')
  .argument('<name>', 'Product name')
  .argument('<price>', 'Price')
  .argument('<stock>', 'Stock')
  .argument('<tags>', 'Comma-separated tags')
  .action(() => {});

// UPDATE
program
  .command('update')
  .description('Update a product by ID')
  .argument('<id>', 'Product ID')
  .argument('<name>', 'New name')
  .argument('<price>', 'New price')
  .argument('<stock>', 'New stock')
  .argument('<tags>', 'Comma-separated tags')
  .action(() => {});

// DELETE
program
  .command('delete')
  .description('Delete a product by ID')
  .argument('<id>', 'Product ID')
  .action(() => {});

// Exit cleanly
program.hook('postAction', () => process.exit(0));
program.parse();
