import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ダーテングex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 140,
	types: ["Darkness"],
	stage: "Stage2",
	evolveFrom: { ja: "コノハナ" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "スキルハック" },
			cost: ["Darkness"],
			effect: {
				ja: "相手の手札を見て、「ポケモンのカード」を1枚選び出す。その後、そのカードの持っているワザを1つ選び、そのワザのダメージや効果を、このワザのものとして使う。（自分のエネルギーに関係する効果にしたがえないなら、このワザは失敗する。）",
			},
		},
		{
			name: { ja: "はめつのじゅもん" },
			damage: 60,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手と同じ名前の相手のベンチポケモン全員にも、それぞれ60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }, { type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765731 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765731 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [275],
}

export default card
