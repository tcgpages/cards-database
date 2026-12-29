import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ホルード" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "大きな 耳は １トンを 超える 岩を 楽に 持ち上げる パワー。 工事現場で 大活躍する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ホルビー" },

	attacks: [
		{
			name: { ja: "ものひろい" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のトラッシュからグッズを2枚選び、相手に見せてから、手札に加える。" },
		},
		{
			name: { ja: "あなをほる" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564543,
				tcgplayer: 603131,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564543,
				tcgplayer: 603131,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [660],
}

export default card
