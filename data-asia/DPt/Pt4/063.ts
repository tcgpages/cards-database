import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ドータクン" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],
	stage: "Stage1",
	evolveFrom: { ja: "ドーミラー" },
	level: 49,

	attacks: [
		{
			name: { ja: "オラクルアロー" },
			cost: ["Metal", "Colorless"],
			effect: { ja: "ダメージカウンターがのっている相手のポケモン1匹に、40ダメージ。" },
		},
		{
			name: { ja: "はんじゅうりょく" },
			damage: 60,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番の終わりまで、自分のにげるエネルギーは、すべてなくなる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676213,
				tcgplayer: 607658,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676213 },
		},
	],
	rarity: "Rare",
	dexId: [437],
}

export default card
