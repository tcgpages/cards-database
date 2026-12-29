import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "トゲキッス" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "もめごとの おこる ばしょには けっして あらわれない。ちかごろは すがたを みかけなくなった。" },
	stage: "Stage2",
	evolveFrom: { ja: "トゲチック" },
	level: 51,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "てんのめぐみ" },
			effect: {
				ja: "自分の番に、このカードを手札から出してポケモンを進化させたとき、1回使える。自分の山札のカードを上から10枚見て、その中の基本エネルギーを好きなだけ選び、自分のポケモンに好きなようにつける。その後、残りのカードを山札にもどし、山札を切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "エアスクロール" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。ウラなら、自分のダメージカウンターを3個とる。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698643,
				tcgplayer: 606869,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698643,
				tcgplayer: 606869,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [468],
}

export default card
