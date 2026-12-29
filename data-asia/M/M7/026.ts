import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ネイティ" },
	illustrator: "cochi8i",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "器用に 木の幹を 駆け登る。  枝先に できた 新しい  木の芽を 好んで ついばむ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こわいしせん" },
			cost: ["Psychic"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンが使うワザのダメージは「-30」される。" },
		},
		{
			name: { ja: "はばたく" },
			damage: 10,
			cost: ["Psychic"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735191 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [177],
}

export default card
