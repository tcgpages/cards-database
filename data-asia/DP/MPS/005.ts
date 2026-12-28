import { Card } from "../../../interfaces"
import Set from "../MPS"

const card: Card = {
	set: Set,
	name: { ja: "水の都のラティアス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "みずのみやこの まもりがみと よばれる。 ひみつのにわで こころのしずくを まもっている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あまえる" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手が使うワザによるダメージは、「-30」される。" },
		},
		{
			name: { ja: "みずあそび" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のエネルギーの数が、相手のエネルギーの数より少ないなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 566545,
				tcgplayer: 613779,
			},
		},
	],
	rarity: "None",
	dexId: [380],
}

export default card
