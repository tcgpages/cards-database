import { Card } from "../../../interfaces"
import Set from "../CS1"

const card: Card = {
	set: Set,
	name: { ja: "マメパト" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],

	description: { ja: "街中で 暮らしている ポケモン。 人懐っこいので 公園や 広場に たくさん 集まってくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なきごえ" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンが使うワザのダメージは「-20」される。" },
		},
		{
			name: { ja: "かぜおこし" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 604653,
				cardmarket: 569849,
			},
		},
	],
	rarity: "None",
	dexId: [519],
}

export default card
