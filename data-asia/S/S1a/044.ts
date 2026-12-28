import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "カメテテ" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "２匹が 海辺の 手ごろな 岩に くっついて 暮らす。 満潮時 協力して エサを 集める。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ダブルチョップ" },
			damage: "50×",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570227 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [688],
}

export default card
