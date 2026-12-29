import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "オニスズメ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "自分の テリトリーを 守るため 短い 羽を はばたかせて 忙しく 飛び回っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふきとばし" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564024,
				tcgplayer: 603624,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564024 },
		},
	],
	rarity: "Common",
	dexId: [21],
}

export default card
