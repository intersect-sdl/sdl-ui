<script lang="ts">
    import '$lib/components/commponents.css';

    let {
        title = 'Accordion Title',
        content = 'Accordion Content',
        open = false,
        class: className = ''
    } = $props<{
        title?: string;
        content?: string;
        open?: boolean;
        class?: string;
    }>();
</script>

<!-- container for the accordion -->
<div class="">
    <!-- Container for the accordion trigger -->
    <div class="">
        <!-- Diamond -->
        <!-- title -->
        <!--  -->
    </div>
    <!-- Container for content -->

</div>
