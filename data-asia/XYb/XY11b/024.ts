import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "マンキー" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "木の上で 生活している。 群れの １匹が 怒り出すと 全員が 意味もなく 暴れ出す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きあいだめ" },
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使う「はねまわる」のダメージは「50」になる。" },
		},
		{
			name: { ja: "はねまわる" },
			damage: 10,
			cost: ["Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562583,
				tcgplayer: 603293,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562583 },
		},
	],
	rarity: "Common",
	dexId: [56],
}

export default card
