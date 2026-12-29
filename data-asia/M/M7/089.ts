import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ペルシアン" },
	illustrator: "Tomowaka",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ニャース" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "おおばんこばん" },
			effect: { ja: "自分の場に、ワザ「ネコにこばん」を持つポケモンが2匹以上いるなら、自分の番に1回使える。自分の山札を2枚引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "よくばりスラッシュ" },
			damage: "20×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分の手札の枚数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735475 },
		},
	],
	regulationMark: "J",
	rarity: "Illustration rare",
	dexId: [53],
}

export default card
