import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ネイティオ" },
	illustrator: "Mori Yuu",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "ほとんど 動かず 鳴きもせず  じっとするのは 過去と 未来を  見ているからだと 信じられている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ネイティ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "エナジーリープ" },
			effect: { ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。相手の手札を見て、その中からエネルギーを1枚選び、相手のポケモンにつける。" },
		},
	],

	attacks: [
		{
			name: { ja: "サイコキネシス" },
			damage: "20+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×40ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735192 },
		},
	],
	regulationMark: "J",
	rarity: "Uncommon",
	dexId: [178],
}

export default card
