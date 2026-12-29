import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ヒトモシ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "ヒトモシの 灯す 明かりは 人や ポケモンの 生命力を 吸い取って 燃えているのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちょっとあぶる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から好きなカードを2枚まで選び、トラッシュする。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562643,
				tcgplayer: 603233,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562643 },
		},
	],
	rarity: "Common",
	dexId: [607],
}

export default card
