import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ルンパッパ" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "楽しい 音楽の リズムが ルンパッパの 細胞を 活性化させて パワーを 発揮するのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハスブレロ" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "α（アルファ）回復" },
			effect: { ja: "このポケモンのHPが回復するとき、その回復する量は2倍になる。" },
		},
	],

	attacks: [
		{
			name: { ja: "おどろかす" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "相手の手札からオモテを見ないで1枚選ぶ。その後、そのカードを見てから相手の山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "スプラッシュダンス" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使う「スプラッシュダンス」のダメージは「+60」される。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563770,
				tcgplayer: 603767,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563770,
				tcgplayer: 603767,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [272],
}

export default card
