import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ランターン" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 110,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "チョンチー" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "せんすい" },
			effect: { ja: "自分の番に1回使える。この番の終わりまで、このポケモンのタイプは水タイプになる。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "パワフルスパーク" },
			damage: "40+",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "自分のポケモンについているエネルギーの合計×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669020,
				tcgplayer: 608814,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 669020 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669020 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669020 },
		},
	],
	rarity: "Rare PRIME",
	dexId: [171],
	suffix: "Prime",
}

export default card
