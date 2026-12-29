import { Card } from "../../../interfaces"
import Set from "../BKc"

const card: Card = {
	set: Set,
	name: { ja: "ゾロア" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 50,
	types: ["Darkness"],

	description: { ja: "相手の 姿に 化けてみせて 驚かせる。 無口な 子供に 化けている ことが 多いらしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Darkness"],
		},
		{
			name: { ja: "つきあげる" },
			damage: "20+",
			cost: ["Darkness", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 605003,
				cardmarket: 569830,
			},
		},
	],
	rarity: "None",
	dexId: [570],
}

export default card
