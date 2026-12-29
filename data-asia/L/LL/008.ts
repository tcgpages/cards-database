import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "ジーランス" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいこのちえ" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札を1枚、ロストゾーンにおく。その後、自分の山札からカードを3枚引く。" },
		},
		{
			name: { ja: "いしあたま" },
			damage: 30,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-30」される。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668942,
				tcgplayer: 608627,
			},
		},
	],
	rarity: "Common",
	dexId: [369],
}

export default card
