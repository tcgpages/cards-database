import { Card } from "../../../interfaces"
import Set from "../MEZ"

const card: Card = {
	set: Set,
	name: { ja: "デリバード" },
	illustrator: "satoma",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "尻尾で エサを 包んで 運ぶ。 山で 遭難した 人に エサを 分け与える 習性。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "エナジープレゼント" },
			effect: {
				ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。自分の山札を上から6枚見て、その中からエネルギーを1枚選び、相手に見せて、手札に加える。残りのカードはウラにして切り、山札の下にもどす。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "たたく" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709137 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [225],
}

export default card
