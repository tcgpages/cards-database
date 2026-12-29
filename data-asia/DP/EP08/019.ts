import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "ドーミラー" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "からだの こうぞうを しらべようと レントゲンで さつえいしたが けっきょく なにも うつらなかった。" },
	stage: "Basic",
	level: "11",

	attacks: [
		{
			name: { ja: "さいみんじゅつ" },
			cost: ["Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "あやしいひかり" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [{ type: "Fire", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690700,
				tcgplayer: 609342,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690700,
				tcgplayer: 609342,
			},
		},
	],
	rarity: "None",
	dexId: [436],
}

export default card
