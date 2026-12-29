import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ワタッコ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "季節風に 流されて 世界を １周してしまう。 途中で 綿胞子を ばらまく。" },
	stage: "Stage2",
	evolveFrom: { ja: "ポポッコ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "かぜまかせ" },
			effect: { ja: "このポケモンと、ついているすべてのカードを、手札にもどす。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "アクロバット" },
			damage: "20+",
			cost: ["Grass"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569077,
				tcgplayer: 601536,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569077 },
		},
	],
	rarity: "Uncommon",
	dexId: [189],
}

export default card
