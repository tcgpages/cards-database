import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "リーフィアLV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "リーフィア" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "エナジーそくせい" },
			effect: { ja: "自分の番に1回使える。自分の手札のエネルギーを1枚選ぶ。その後、そのエネルギーを、自分のポケモンにつける。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "しんりょくのまい" },
			damage: "30+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "自分の場のエネルギーの合計×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698600 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698600,
				tcgplayer: 606851,
			},
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [470],
}

export default card
