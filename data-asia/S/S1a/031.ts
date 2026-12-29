import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "パルスワンV" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 200,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "そうでん" },
			cost: ["Lightning"],
			effect: { ja: "自分の山札から雷エネルギーを2枚まで選び、ベンチポケモンに好きなようにつける。そして山札を切る。" },
		},
		{
			name: { ja: "ライトニングストーム" },
			damage: "10+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "自分の場のポケモンについている雷エネルギーの数×30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570214 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [836],
}

export default card
