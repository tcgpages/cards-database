import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ムーランド" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "吹雪で 閉ざされた 山に 入り 遭難した 人を 助ける。 長い 毛が 寒さを 防ぐ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハーデリア" },

	attacks: [
		{
			name: { ja: "スペシャルファング" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンに特殊エネルギーがついているなら、40ダメージを追加。" },
		},
		{
			name: { ja: "ほえたてる" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンが使うワザのダメージは「-30」される。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569294,
				tcgplayer: 601418,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [508],
}

export default card
