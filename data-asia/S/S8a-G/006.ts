import { Card } from "../../../interfaces"
import Set from "../S8a-G"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウVMAX" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 310,
	types: ["Lightning"],
	stage: "VMAX",
	evolveFrom: { ja: "ピカチュウV" },

	attacks: [
		{
			name: { ja: "キョダイボルテッカー" },
			damage: "120+",
			cost: ["Lightning", "Lightning", "Lightning"],
			effect: { ja: "のぞむなら、このポケモンについているエネルギーを、すべてトラッシュする。その場合、150ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594174 },
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [25],
}

export default card
