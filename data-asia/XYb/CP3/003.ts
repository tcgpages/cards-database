import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "ヒトカゲ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "元気すぎる ボクの ヒトカゲ。 どうしたら もっと 仲良く なれるかな？" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "やんちゃ" },
			damage: "20×",
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、このポケモンにのっているダメカンの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563118,
				tcgplayer: 605454,
			},
		},
	],
	rarity: "Common",
	dexId: [4],
}

export default card
