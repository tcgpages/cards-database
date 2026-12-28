import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "メレシー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 70,
	types: ["Fairy"],

	description: { ja: "地下深くの 高温 高圧な 環境で 生まれた。 頭の 石から エネルギーを 放つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "クリスタルバリア" },
			cost: ["Fairy"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "ワンダーブラスト" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている妖エネルギーの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564357,
				tcgplayer: 603333,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564357 },
		},
	],
	rarity: "Rare",
	dexId: [703],
}

export default card
