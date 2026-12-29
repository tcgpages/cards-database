import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "ノクタス" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],

	description: { ja: "よるになると かつどうを はじめる。 さばくの あつさに つかれはてた えものを みつけだし とらえるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "サボネア" },
	level: 36,

	attacks: [
		{
			name: { ja: "ミサイルばり" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×20ダメージ。" },
		},
		{
			name: { ja: "ニードルアーム" },
			damage: "50+",
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "ダメージを与えるとき、すでに相手にダメージカウンターがのっているなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698650,
				tcgplayer: 606822,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698650,
				tcgplayer: 606822,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [332],
}

export default card
