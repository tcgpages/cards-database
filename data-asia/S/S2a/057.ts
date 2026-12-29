import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "オオタチ" },
	illustrator: "tetsuya koizumi",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: { ja: "細長い 体の 形に 合わせた 巣を 作り 他の ポケモンは 入れなくしている。" },
	stage: "Stage1",
	evolveFrom: { ja: "オタチ" },

	attacks: [
		{
			name: { ja: "じょうきげん" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を3枚引く。" },
		},
		{
			name: { ja: "テールスマッシュ" },
			damage: 90,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570331 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [162],
}

export default card
