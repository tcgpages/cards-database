import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ビリジオン" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ダブルドロー" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を2枚引く。" },
		},
		{
			name: { ja: "リーフスラッガー" },
			damage: 40,
			cost: ["Grass", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使う「リーフスラッガー」のダメージは「+40」される。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 567596 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 567596 },
		},
	],
	rarity: "Secret Rare",
	dexId: [640],
}

export default card
