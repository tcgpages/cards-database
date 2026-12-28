import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "マラカッチ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "乾燥した 土地で 暮らす。 体を リズミカルに 動かすと マラカスのような 音を 奏でる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れんぞくシェイク" },
			cost: ["Grass"],
			effect: { ja: "コインを3回投げる。オモテの数が1回なら10ダメージ、オモテの数が2回なら30ダメージ、すべてオモテなら60ダメージを、相手のバトルポケモンに与える。" },
		},
		{
			name: { ja: "ギガドレイン" },
			damage: 50,
			cost: ["Grass", "Grass", "Grass"],
			effect: { ja: "相手のバトルポケモンに与えたダメージぶん、このポケモンのHPを回復する。" },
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
				cardmarket: 569907,
				tcgplayer: 600866,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569907,
				tcgplayer: 600866,
			},
		},
	],
	rarity: "Common",
	dexId: [556],
}

export default card
