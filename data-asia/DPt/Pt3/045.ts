import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ソルロック" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Basic",
	level: 41,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "たいようのよげん" },
			effect: {
				ja: "自分の場に「ルナトーン」がいるなら、自分の番に1回使える。自分の山札のカードを上から3枚見て、好きな順番に入れ替えて、山札の上にもどす。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ルナターン" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: {
				ja: "自分のトラッシュに「ルナトーン」があるなら、30ダメージを追加。その後、自分のトラッシュの「ルナトーン」を1枚、相手プレイヤーに見せてから、山札にもどし、山札を切る。",
			},
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677595,
				tcgplayer: 607430,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677595,
				tcgplayer: 607430,
			},
		},
	],
	rarity: "Rare",
	dexId: [338],
}

export default card
