import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "グラードン" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: { ja: "高熱で 水を 蒸発させて 大地を 広げたと 言われている。 カイオーガと 激しく 戦った。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひでり" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札にある闘エネルギーを2枚まで、自分のポケモン1匹につける。" },
		},
		{
			name: { ja: "ふるえるだいち" },
			damage: 130,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「ふるえるだいち」が使えない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481939,
				tcgplayer: 594956,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [383],
}

export default card
