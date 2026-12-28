import { Card } from "../../../interfaces"
import Set from "../SEF"

const card: Card = {
	set: Set,
	name: { ja: "セレビィ" },
	illustrator: "Yuu Nishida",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "時間を 越える 力を 使う。 平和な 時代にだけ 姿を 見せると 言われている。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "もりのさんさく" },
			effect: {
				ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。自分の山札を上から6枚見る。その中からエネルギーを1枚選び、相手に見せて、手札に加える。残りのカードは山札にもどして切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "リーフステップ" },
			damage: 40,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 523635 },
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [251],
}

export default card
