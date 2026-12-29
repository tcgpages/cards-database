import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "コノハナ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],

	description: { ja: "コノハナが かなでる くさぶえの ねいろは ひとを ふあんにさせる。もりの おくに すんでいる。" },
	stage: "Stage1",
	evolveFrom: { ja: "タネボー" },
	level: 28,

	attacks: [
		{
			name: { ja: "いじわる" },
			cost: ["Darkness"],
			effect: { ja: "コインを1回投げオモテなら、相手の場のエネルギーを1個トラッシュ。" },
		},
		{
			name: { ja: "かまいたち" },
			damage: 40,
			cost: ["Darkness", "Darkness"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [274],
}

export default card
