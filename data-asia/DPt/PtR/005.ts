import { Card } from "../../../interfaces"
import Set from "../PtR"

const card: Card = {
	set: Set,
	name: { ja: "フィオネ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "あたたかい うみに すむ ポケモン。 あたまの うきぶくろを ふくらませて なみまを ただよい えさを さがす。" },
	stage: "Basic",
	level: 20,

	attacks: [
		{
			name: { ja: "あまえる" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手が使うワザのダメージは、「-20」される。" },
		},
		{
			name: { ja: "うずしお" },
			damage: 30,
			cost: ["Water", "Water"],
			effect: { ja: "コインを1回投げオモテなら、相手のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676421,
				tcgplayer: 607921,
			},
		},
	],
	rarity: "None",
	dexId: [489],
}

export default card
