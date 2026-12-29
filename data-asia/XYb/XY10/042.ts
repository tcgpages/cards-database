import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ブラッキーEX" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 170,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "よるのとばり" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "自分の手札を好きなだけトラッシュし、トラッシュした枚数ぶん、自分の山札を引く。" },
		},
		{
			name: { ja: "エンドゲーム" },
			damage: 70,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージで、相手のM進化ポケモンをきぜつさせたなら、サイドを2枚多くとる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 562984 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562984 },
		},
	],
	rarity: "Double rare",
	dexId: [197],
}

export default card
