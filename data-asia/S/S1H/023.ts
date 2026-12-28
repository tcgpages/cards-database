import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "ムンナ" },
	illustrator: "Asako Ito",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "夢を 食べて 煙を 吐く。 楽しい 夢なら ピンク色で 悪夢の ときは 黒っぽいぞ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つきのひかり" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "ねんどうだん" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568475 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [517],
}

export default card
