import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "ディアルガ" },
	illustrator: "Nakaoka",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "じかんを あやつる ちからを もつ。シンオウちほうでは かみさまと よばれ しんわに とうじょうする。" },
	stage: "Basic",
	level: 68,

	attacks: [
		{
			name: { ja: "ときのさけび" },
			damage: 10,
			cost: ["Metal"],
			effect: { ja: "自分の山札からカードを1枚引く。" },
		},
		{
			name: { ja: "ラスターカノン" },
			damage: 40,
			cost: ["Metal", "Metal", "Colorless"],
			effect: {
				ja: "のぞむなら、自分のエネルギーをすべて、手札にもどしてよい。その場合、相手を1進化ぶん退化させる。退化のためにはがした「ポケモンのカード」は、相手プレイヤーの山札にもどし、山札を切る。",
			},
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699392,
				tcgplayer: 605678,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699392,
				tcgplayer: 605678,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [483],
}

export default card
