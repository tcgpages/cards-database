import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ハッサム" },
	illustrator: "Hiroki Asanuma",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: { ja: "目玉模様の ついた ハサミを 振り上げて 威嚇する だけでなく そのまま 振り下ろすので 危険だ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ストライク" },

	attacks: [
		{
			name: { ja: "てっこうざん" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンは「ポケモンEX」からワザのダメージを受けない。" },
		},
		{
			name: { ja: "スラッシュダウン" },
			damage: 100,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「スラッシュダウン」を使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568486,
				tcgplayer: 601648,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 568486 },
		},
	],
	rarity: "Rare",
	dexId: [212],
}

export default card
