import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ヤトウモリ" },
	illustrator: "SATOSHI NAKAI",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "毒袋で つくった 体液を しっぽの 炎で 熱して 毒ガスを 発生させる 仕組み。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スモッグ" },
			cost: ["Fire"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568521 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [757],
}

export default card
