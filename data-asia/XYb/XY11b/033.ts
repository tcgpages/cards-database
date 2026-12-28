import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "イベルタル" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 130,
	types: ["Darkness"],

	description: { ja: "寿命が つきるとき あらゆる 生き物の 命を 吸いつくし 繭の 姿に 戻るという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "デスウイング" },
			damage: 30,
			cost: ["Darkness"],
			effect: { ja: "自分のトラッシュから悪エネルギーを1枚選び、ベンチポケモンにつける。" },
		},
		{
			name: { ja: "やみのやいば" },
			damage: 100,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、次の自分の番、このポケモンはワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562592,
				tcgplayer: 603320,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562592 },
		},
	],
	rarity: "Rare",
	dexId: [717],
}

export default card
