<script lang="ts">

</script>

<nav class='nav-ws'>
    <ul>
        <li>search</li>
        <li>home</li>
        <li>inbox</li>
    </ul>
    <section>
        <header><h1>Expression</h1></header>
        <ul>
            <li>container 1</li>
            <li>container 2</li>
            <li>container 3</li>
        </ul>
    </section>
</nav>

<style>
    .nav-ws {
        grid-area: sidebar;
    }
    .nav-ws, .nav-ws ul, .nav-ws ul li {
        border-width: 1px;
        border-style: dashed;
        border-color: #00662c;
    }
    .nav-ws ul, .nav-ws ul li {
        margin: 2px;
        padding: 2px;
    }
</style>