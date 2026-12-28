import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ルギア" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "海の神様と 伝えられる ポケモン。 嵐の 夜 姿を 見たという 話が 伝えられる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "プレッシャー" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手のバトルポケモンが使うワザのダメージは、すべて「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ライジングバーン" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが「ポケモンEX」なら、60ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563000 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563000 },
		},
	],
	rarity: "Rare",
	dexId: [249],
}

export default card
