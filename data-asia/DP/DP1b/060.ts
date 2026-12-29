import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ヨノワール" },
	illustrator: "Takabon",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "あたまの アンテナで れいかいからの でんぱを じゅしん。しじを うけて ひとを れいかいへ つれていくのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "サマヨール" },
	level: 42,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "やみのてのひら" },
			effect: {
				ja: "相手のベンチポケモンが4匹以上いるなら、自分の番に1回使える。相手のベンチポケモン1匹と、そのポケモンについているすべてのカードを、相手プレイヤーの山札にもどし、切る。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "じゅおん" },
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "相手にダメージカウンターを5個のせる。さらに、相手プレイヤーがすでにとったサイドの数ぶんのダメージカウンターを、相手にのせる。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+30" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
		},
		{ type: "holo" },
	],
	rarity: "Holo Rare",
	dexId: [477],
}

export default card
