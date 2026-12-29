import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "マリルリ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 100,
	types: ["Fairy"],

	description: { ja: "お腹の 泡のような 模様は 水の 中で 自分の 姿を カモフラージュ してくれる。" },
	stage: "Stage1",
	evolveFrom: { ja: "マリル" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "α（アルファ）回復" },
			effect: { ja: "このポケモンのHPが回復するとき、その回復する量は2倍になる。" },
		},
	],

	attacks: [
		{
			name: { ja: "しっぽビンタ" },
			damage: "30×",
			cost: ["Fairy", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
		{
			name: { ja: "ひきしお" },
			damage: "100-",
			cost: ["Fairy", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージぶん、このワザのダメージは小さくなる。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563803,
				tcgplayer: 603728,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563803 },
		},
	],
	rarity: "Rare",
	dexId: [184],
}

export default card
