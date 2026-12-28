import { Card } from "../../../interfaces"
import Set from "../SEK"

const card: Card = {
	set: Set,
	name: { ja: "ボルケニオン" },
	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "背中の アームから 体内の 水蒸気を 噴射する。 山 ひとつ 吹き飛ばす 威力。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶちかます" },
			damage: 50,
			cost: ["Water", "Colorless"],
		},
		{
			name: { ja: "ダイナマイトスチーム" },
			damage: "120×",
			cost: ["Water", "Water", "Water", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×120ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 523750,
				tcgplayer: 594265,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [721],
}

export default card
