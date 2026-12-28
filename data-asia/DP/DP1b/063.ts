import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "スコルピ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "しっぽの ツメで えものを はさみ どくを おくりこむ。どくが きくまで ぜったいに はなさない しゅうねん。" },
	stage: "Basic",
	level: 9,

	attacks: [
		{
			name: { ja: "どくばり" },
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手をどくにする。" },
		},
		{
			name: { ja: "ミサイルばり" },
			damage: "10×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Common",
	dexId: [451],
}

export default card
