import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "レジギガスFB" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],
	stage: "Basic",
	level: 50,

	attacks: [
		{
			name: { ja: "ドレインパンチ" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のエネルギーの数ぶんのダメージカウンターを、自分からとる。" },
		},
		{
			name: { ja: "レインボーラリアット" },
			damage: "20×",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分の場のSPポケモンのタイプの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677638,
				tcgplayer: 607407,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677638 },
		},
	],
	rarity: "Holo Rare",
	dexId: [486],
	suffix: "SP",
}

export default card
