import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ワルビアル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],

	description: { ja: "双眼鏡の ように 遠くの ものを 拡大して 見る ことが できる 目を 持つ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ワルビル" },

	attacks: [
		{
			name: { ja: "いちゃもん" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが持っているワザを1つ選ぶ。次の相手の番、このワザを受けた相手のバトルポケモンは、選ばれたワザを使えない。" },
		},
		{
			name: { ja: "デスロール" },
			damage: "60+",
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "ダメージを与えるとき、すでに相手のバトルポケモンにダメカンがのっているなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569967,
				tcgplayer: 600862,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 569967,
				tcgplayer: 600862,
			},
		},
	],
	rarity: "Rare",
	dexId: [553],
}

export default card
