import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "デンリュウ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 130,
	types: ["Lightning"],
	stage: "Stage2",
	evolveFrom: { ja: "モココ" },
	level: 57,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ダメージバインド" },
			effect: { ja: "ダメージカウンターがのっているおたがいのポケモン全員は、ポケパワーを使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ギガボルト" },
			damage: "30+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。ウラなら、相手をマヒにする。" },
		},
		{
			name: { ja: "エネリフレクト" },
			damage: 70,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "自分のエネルギーを1個、自分のベンチポケモンにつけ替える。（自分のベンチポケモンがいないなら、この効果はなくなる。）" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+30" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678622,
				tcgplayer: 607049,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678622,
				tcgplayer: 607049,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [181],
}

export default card
