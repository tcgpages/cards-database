import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "トリデプス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],
	stage: "Stage2",
	evolveFrom: { ja: "タテトプス" },
	level: 56,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "きんぞくしつ" },
			effect: { ja: "このポケモンに「ポケモンのどうぐ」がついているなら、ポケモンチェックのたび、このポケモンのダメージカウンターを1個とる。" },
		},
	],

	attacks: [
		{
			name: { ja: "てっぺき" },
			damage: 30,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "アイアンタックル" },
			damage: 80,
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "自分にも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678657,
				tcgplayer: 607064,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678657,
				tcgplayer: 607064,
			},
		},
	],
	rarity: "Rare",
	dexId: [411],
}

export default card
