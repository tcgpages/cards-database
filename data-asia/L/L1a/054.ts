import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ハピナス" },
	illustrator: "Noriko Hotta",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ラッキー" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ハッピーナース" },
			effect: {
				ja: "自分の番に、このカードを手札から出してポケモンを進化させたとき、1回使える。ダメカンがのっている自分のポケモン全員のHPをすべて回復し、そのポケモンについているエネルギーをすべてトラッシュ。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "かいりき" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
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
				cardmarket: 669968,
				tcgplayer: 608056,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669968,
				tcgplayer: 608157,
			},
		},
	],
	rarity: "Rare PRIME",
	dexId: [242],
	suffix: "Prime",
}

export default card
