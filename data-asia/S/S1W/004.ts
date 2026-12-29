import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ダダリンV" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 220,
	types: ["Grass"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "イカリのいかり" },
			damage: "30+",
			cost: ["Grass"],
			effect: { ja: "前の相手の番に、ワザのダメージで、自分の草ポケモンがきぜつしていたなら、90ダメージ追加。" },
		},
		{
			name: { ja: "ギガハンマー" },
			damage: 200,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「ギガハンマー」が使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568517 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [781],
}

export default card
