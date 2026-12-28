import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "セキタンザン" },
	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 160,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "トロッゴン" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "タールジェネレート" },
			effect: { ja: "自分の番に1回使える。自分のトラッシュから炎エネルギーと闘エネルギーをそれぞれ1枚まで選び、自分のポケモンに好きなようにつける。" },
		},
	],

	attacks: [
		{
			name: { ja: "やきなだれ" },
			damage: 130,
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568823 },
		},
	],
	regulationMark: "D",
	rarity: "Secret Rare",
	dexId: [839],
}

export default card
