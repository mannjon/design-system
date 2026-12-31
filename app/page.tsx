import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CardStyled } from "@/components/ui/cardstyled";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

export default function Page() {
  return (
    <main>
      <section>
        <h2>Accordion</h2>
        <Accordion type="single" collapsible defaultValue="item-1">
          <AccordionItem value="item-1">
            <AccordionTrigger>Placeholder</AccordionTrigger>
            <AccordionContent>Placeholder text.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Placeholder</AccordionTrigger>
            <AccordionContent>Placeholder text.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      <section>
        <h2>Badge</h2>
        <Badge>Badge</Badge>
      </section>

      <section>
        <h2>Button</h2>
        <Button>Button</Button>
      </section>

      <section>
        <h2>Card</h2>
        <Card>
          <CardHeader>
            <CardTitle>Placeholder</CardTitle>
            <CardDescription>Placeholder text.</CardDescription>
          </CardHeader>
          <CardContent>Placeholder text.</CardContent>
          <CardFooter>Placeholder text.</CardFooter>
        </Card>
      </section>

      <section>
        <h2>CardStyled</h2>
        <CardStyled />
      </section>

      <section>
        <h2>Checkbox</h2>
        <Checkbox defaultChecked />
      </section>

      <section>
        <h2>Collapsible</h2>
        <Collapsible defaultOpen>
          <CollapsibleTrigger>Placeholder</CollapsibleTrigger>
          <CollapsibleContent>Placeholder text.</CollapsibleContent>
        </Collapsible>
      </section>

      <section>
        <h2>DropdownMenu</h2>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button>Placeholder</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Placeholder</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Placeholder</DropdownMenuItem>
            <DropdownMenuItem>Placeholder</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </section>

      <section>
        <h2>Input</h2>
        <Input placeholder="Placeholder" />
      </section>

      <section>
        <h2>Label</h2>
        <Label>Label</Label>
      </section>

      <section>
        <h2>NavigationMenu</h2>
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Placeholder</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink href="#">Placeholder</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#">Placeholder</NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </section>

      <section>
        <h2>Pagination</h2>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>
                1
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">2</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </section>

      <section>
        <h2>Separator</h2>
        <Separator />
      </section>

      <section>
        <h2>Table</h2>
        <Table>
          <TableCaption>Placeholder text.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Placeholder</TableHead>
              <TableHead>Placeholder</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Placeholder</TableCell>
              <TableCell>Placeholder</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Placeholder</TableCell>
              <TableCell>Placeholder</TableCell>
            </TableRow>
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell>Placeholder</TableCell>
              <TableCell>Placeholder</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </section>

      <section>
        <h2>Tabs</h2>
        <Tabs defaultValue="tab-1">
          <TabsList>
            <TabsTrigger value="tab-1">Placeholder</TabsTrigger>
            <TabsTrigger value="tab-2">Placeholder</TabsTrigger>
          </TabsList>
          <TabsContent value="tab-1">Placeholder text.</TabsContent>
          <TabsContent value="tab-2">Placeholder text.</TabsContent>
        </Tabs>
      </section>

      <section>
        <h2>Textarea</h2>
        <Textarea placeholder="Placeholder" />
      </section>
    </main>
  );
}
