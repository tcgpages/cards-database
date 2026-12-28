import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "マラカッチ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "乾燥した 土地で 暮らす。 体を リズミカルに 動かすと マラカスのような 音を 奏でる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しびればり" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "きょうかニードル" },
			damage: "40+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンに「ポケモンのどうぐ」がついているなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569080,
				tcgplayer: 601501,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569080 },
		},
	],
	rarity: "Common",
	dexId: [556],
}

export default card
