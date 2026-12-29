import { Card } from "../../../interfaces"
import Set from "../SMK"

const card: Card = {
	set: Set,
	name: { ja: "ゴローン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "崖を 登り 山頂を 目指す。 てっぺんに 着くなり すぐに 来た 山道を 転がり 落ちていく。" },
	stage: "Stage1",
	evolveFrom: { ja: "イシツブテ" },

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "どせきりゅう" },
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている闘エネルギーを2個トラッシュし、相手のポケモン1匹に、80ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564783,
				tcgplayer: 596577,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [75],
}

export default card
